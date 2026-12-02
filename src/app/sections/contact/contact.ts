import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { CONTACT } from '../../core/data/contact.data';
import { LanguageService } from '../../core/services/language.service';
import { ContactService } from '../../core/services/contact.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';

type ContactStatus = 'idle' | 'sending' | 'success' | 'error';
type RequiredField = 'name' | 'email' | 'message';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RevealDirective, TranslocoPipe],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly formBuilder = inject(FormBuilder);
  private readonly contact = inject(ContactService);
  private readonly language = inject(LanguageService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly host = inject(ElementRef<HTMLElement>);

  protected readonly email = CONTACT.email;
  protected readonly github = CONTACT.github;
  protected readonly linkedin = CONTACT.linkedin;
  protected readonly cvHref = computed(() => CONTACT.cv[this.language.lang()]);
  protected readonly status = signal<ContactStatus>('idle');
  private readonly submitted = signal(false);

  protected readonly form = this.formBuilder.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
    subject: [''],
    message: ['', [Validators.required, Validators.minLength(10)]],
    botcheck: [''],
  });

  constructor() {
    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      if (this.status() === 'success') {
        this.status.set('idle');
      }
    });
  }

  protected invalid(field: RequiredField): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.touched || this.submitted());
  }

  protected nameError(): string {
    return 'contact.errors.name';
  }

  protected emailError(): string {
    return this.form.controls.email.hasError('required')
      ? 'contact.errors.emailRequired'
      : 'contact.errors.emailInvalid';
  }

  protected messageError(): string {
    return this.form.controls.message.hasError('required')
      ? 'contact.errors.messageRequired'
      : 'contact.errors.messageMin';
  }

  protected send(): void {
    if (this.status() === 'sending') {
      return;
    }

    this.trimFields();

    if (this.form.controls.botcheck.value) {
      this.finishAsSuccess();
      return;
    }

    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.status.set('idle');
      this.focusFirstInvalid();
      return;
    }

    this.status.set('sending');
    const { name, email, subject, message } = this.form.getRawValue();
    this.contact
      .send({ name, email, subject, message })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.finishAsSuccess(),
        error: () => this.status.set('error'),
      });
  }

  private trimFields(): void {
    const { name, email, subject, message, botcheck } = this.form.getRawValue();
    this.form.setValue({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      botcheck: botcheck.trim(),
    });
  }

  private finishAsSuccess(): void {
    this.form.reset();
    this.submitted.set(false);
    this.status.set('success');
  }

  private focusFirstInvalid(): void {
    const field = (['name', 'email', 'message'] as const).find(
      (key) => this.form.controls[key].invalid,
    );
    if (!field) {
      return;
    }
    const target = this.host.nativeElement.querySelector(`#contact-${field}`);
    if (target instanceof HTMLElement) {
      target.focus();
    }
  }
}

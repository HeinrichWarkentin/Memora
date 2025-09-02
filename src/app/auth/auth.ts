import { Component } from '@angular/core'
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms'
import { SupabaseService } from '../supabase.service'
import { CommonModule } from '@angular/common'
import { AppHeaderComponent } from '../app-header/app-header.component'

@Component({
  selector: 'app-auth',
  templateUrl: './auth.html',
  styleUrls: ['./auth.scss'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, AppHeaderComponent]
})
export class AuthComponent {
  signInForm!: FormGroup
  isSignUp = false
  constructor(
    private readonly supabase: SupabaseService,
    private readonly formBuilder: FormBuilder
  ) {}

  loading = false
  ngOnInit() {
    this.signInForm = this.formBuilder.group({
      email: '',
      password: '',
    })
  }

  toggleMode() {
    this.isSignUp = !this.isSignUp
  }

  async onSubmit(): Promise<void> {
    try {
      this.loading = true
      const { email, password } = this.signInForm.value
      let result
      if (this.isSignUp) {
        result = await this.supabase.signUp(email, password)
      } else {
        result = await this.supabase.signInWithPassword(email, password)
      }
      if (result.error) throw result.error
      if (this.isSignUp) {
        alert('Registration successful! Please check your email to confirm your account.')
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message)
      }
    } finally {
      this.signInForm.reset()
      this.loading = false
    }
  }
}
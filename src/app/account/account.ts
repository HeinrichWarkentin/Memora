import { Component, OnInit } from '@angular/core'
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms'
import { AuthSession } from '@supabase/supabase-js'
import { Profile, SupabaseService } from '../supabase.service'
import { CommonModule } from '@angular/common'
import { AppHeaderComponent } from '../app-header/app-header.component'

@Component({
  selector: 'app-account',
  templateUrl: './account.html',
  styleUrls: ['./account.scss'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, AppHeaderComponent]
})
export class AccountComponent implements OnInit {
  loading = false
  profile!: Profile
  updateProfileForm!: FormGroup
  session: AuthSession | null = null

  get avatarUrl() {
    return this.updateProfileForm.value.avatar_url as string
  }
  async updateAvatar(event: string): Promise<void> {
    this.updateProfileForm.patchValue({
      avatar_url: event,
    })
    await this.updateProfile()
  }

  constructor(
    private readonly supabase: SupabaseService,
    private formBuilder: FormBuilder
  ) {
    this.updateProfileForm = this.formBuilder.group({
      username: ''
    })
  }

  async ngOnInit(): Promise<void> {
    this.session = await this.supabase.getCurrentSession();
    if (this.session) {
      await this.getProfile()

      const { username } = this.profile
      this.updateProfileForm.patchValue({
        username,
      })
    }
  }

  async getProfile() {
    try {
      this.loading = true
      if (!this.session || !this.session.user) {
        throw new Error('No user session');
      }
      const { user } = this.session
      const { data: profile, error, status } = await this.supabase.profile(user)

      if (error && status !== 406) {
        throw error
      }

      if (profile) {
        this.profile = profile
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message)
      }
    } finally {
      this.loading = false
    }
  }

  async updateProfile(): Promise<void> {
    try {
      this.loading = true
      if (!this.session || !this.session.user) {
        throw new Error('No user session');
      }
      const { user } = this.session

      const username = this.updateProfileForm.value.username as string

      const { error } = await this.supabase.updateProfile({
        id: user.id,
        username,
      })
      if (error) throw error
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message)
      }
    } finally {
      this.loading = false
    }
  }

  async signOut() {
    await this.supabase.signOut()
  }
}
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ResumeComponent } from './pages/resume/resume.component';
import { CoverLetterComponent } from './pages/cover-letter/cover-letter.component';
import { AutoApplyComponent } from './pages/auto-apply/auto-apply.component';
import { FeedComponent } from './pages/feed/feed.component';
import { MessagesComponent } from './pages/messages/messages.component';
import { JobsComponent } from './pages/jobs/jobs.component';
import { SigninComponent } from './pages/auth/signin/signin.component';
import { SignupComponent } from './pages/auth/signup/signup.component';
import { ForgotPasswordComponent } from './pages/auth/forgot-password/forgot-password.component';
import { OauthRedirectComponent } from './pages/auth/oauth-redirect/oauth-redirect.component';
import { NotFoundComponent } from './pages/errors/not-found/not-found.component';
import { ServerErrorComponent } from './pages/errors/server-error/server-error.component';

const routes: Routes = [
  // Auth routes (no shell)
  { path: 'signin',          component: SigninComponent },
  { path: 'signup',          component: SignupComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'oauth2/redirect', component: OauthRedirectComponent },
  // Error pages
  { path: '500',             component: ServerErrorComponent },
  { path: '404',             component: NotFoundComponent },
  // App routes (all require an authenticated session)
  { path: '',          redirectTo: 'signin', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'resume',    component: ResumeComponent, canActivate: [authGuard] },
  { path: 'cover-letter', component: CoverLetterComponent, canActivate: [authGuard] },
  { path: 'auto-apply',   component: AutoApplyComponent, canActivate: [authGuard] },
  { path: 'feed',         component: FeedComponent, canActivate: [authGuard] },
  { path: 'messages',     component: MessagesComponent, canActivate: [authGuard] },
  { path: 'jobs',         component: JobsComponent, canActivate: [authGuard] },
  // Wildcard → 404
  { path: '**', component: NotFoundComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

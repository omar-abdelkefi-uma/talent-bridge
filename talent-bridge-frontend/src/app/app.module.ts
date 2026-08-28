import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AuthInterceptor } from './core/auth.interceptor';

import { AppComponent } from './app.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { TopbarComponent } from './layout/topbar/topbar.component';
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

@NgModule({
  declarations: [
    AppComponent, SidebarComponent, TopbarComponent,
    DashboardComponent, ResumeComponent, CoverLetterComponent,
    AutoApplyComponent, FeedComponent, MessagesComponent, JobsComponent, SigninComponent, SignupComponent, ForgotPasswordComponent, OauthRedirectComponent, NotFoundComponent, ServerErrorComponent
  ],
  imports: [
    BrowserModule, AppRoutingModule,
    FormsModule, ReactiveFormsModule, HttpClientModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}

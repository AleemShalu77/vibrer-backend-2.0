import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

import {
  renderForgotPasswordTemplate,
  renderRegistrationTemplate,
} from './mail.templates';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: nodemailer.Transporter;
  private readonly emailFrom: string;
  private readonly frontendUrl: string;

  constructor(private readonly configService: ConfigService) {
    const host = this.configService.get<string>('EMAIL_HOST') || 'smtp.ionos.com';
    const port = parseInt(this.configService.get<string>('EMAIL_PORT') || '587', 10);
    const emailFrom = this.configService.get<string>('EMAIL_FROM');
    const emailPassword = this.configService.get<string>('EMAIL_PASSWORD');
    const frontendUrl = this.configService.get<string>('FRONTEND_URL');

    if (!emailFrom || !emailPassword || !frontendUrl) {
      throw new InternalServerErrorException(
        'Email configuration is missing. Please set EMAIL_FROM, EMAIL_PASSWORD, and FRONTEND_URL.',
      );
    }

    this.emailFrom = emailFrom;
    this.frontendUrl = frontendUrl;
    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user: emailFrom,
        pass: emailPassword,
      },
    });
  }

  async sendVerificationEmail(email: string, token: string) {
    await this.sendMail({
      to: email,
      subject: 'Vibrer Email Verification',
      html: renderRegistrationTemplate(this.frontendUrl, token),
    });
  }

  async sendForgotPasswordEmail(email: string, token: string) {
    await this.sendMail({
      to: email,
      subject: 'Forgot Password',
      html: renderForgotPasswordTemplate(this.frontendUrl, token, email),
    });
  }

  private async sendMail({
    to,
    subject,
    html,
  }: {
    to: string;
    subject: string;
    html: string;
  }) {
    try {
      await this.transporter.sendMail({
        from: this.emailFrom,
        to,
        subject,
        text: html.replace(/<[^>]+>/g, ' '),
        html,
      });
    } catch (error) {
      this.logger.error(`Failed to send email to ${to}`, error instanceof Error ? error.stack : undefined);
      throw error;
    }
  }
}

import { ConfigService } from '@nestjs/config';
export declare class MailService {
    private readonly configService;
    private readonly logger;
    private readonly transporter;
    private readonly emailFrom;
    private readonly frontendUrl;
    constructor(configService: ConfigService);
    sendVerificationEmail(email: string, token: string): Promise<void>;
    sendForgotPasswordEmail(email: string, token: string): Promise<void>;
    private sendMail;
}

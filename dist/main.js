import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { loadEnvironment } from './config/environment.js';
async function bootstrap() {
    const environment = loadEnvironment();
    const app = await NestFactory.create(AppModule);
    app.setGlobalPrefix('api');
    app.enableCors({ origin: environment.FRONTEND_URL, credentials: true });
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const swaggerConfig = new DocumentBuilder()
        .setTitle('SiteAudit Pro API')
        .setDescription('SiteAudit Pro backend API')
        .setVersion('1.0')
        .addCookieAuth('siteaudit_session')
        .build();
    SwaggerModule.setup('api/docs', app, SwaggerModule.createDocument(app, swaggerConfig));
    await app.listen(environment.PORT);
}
await bootstrap();
//# sourceMappingURL=main.js.map
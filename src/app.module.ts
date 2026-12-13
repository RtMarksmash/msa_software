import { Module } from '@nestjs/common';
import { ConfigModule , ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { OrganizationsModule } from './modules/organizations/organizations.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { AssetsModule } from './modules/assets/assets.module.js';
import { MaintenancePlansModule } from './modules/maintenance-plans/maintenance-plans.module.js';
import { MaintenanceSchedulingModule } from './modules/maintenance-scheduling/maintenance-scheduling.module.js';
import { WorkOrdersModule } from './modules/work-orders/work-orders.module.js';
import { MaterialsModule } from './modules/materials/materials.module.js';
import { IndicatorsModule } from './modules/indicators/indicators.module.js';
import { ReportsModule } from './modules/reports/reports.module.js';
import { DocumentsModule } from './modules/documents/documents.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true , envFilePath: '.env' }), 
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule], 
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        autoLoadEntities: true,
        synchronize: false,
      }),
    }), OrganizationsModule, UsersModule, AuthModule, AssetsModule, MaintenancePlansModule, MaintenanceSchedulingModule, WorkOrdersModule, MaterialsModule, IndicatorsModule, ReportsModule, DocumentsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

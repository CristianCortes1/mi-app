import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global()
@Module({
    providers: [PrismaService],
    exports: [PrismaService], // ← lo vuelve accesible desde cualquier módulo
})
export class PrismaModule {}

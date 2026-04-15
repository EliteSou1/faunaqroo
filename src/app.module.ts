import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { SpeciesModule } from './species/species.module';
import { SightingsModule } from './sightings/sightings.module';

@Module({
  imports: [PrismaModule, UsersModule, SpeciesModule, SightingsModule],
})
export class AppModule {}
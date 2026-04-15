import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSpeciesDto } from './dto/create-species.dto';

@Injectable()
export class SpeciesService {
  constructor(private readonly prisma: PrismaService) {}

  create(createSpeciesDto: CreateSpeciesDto) {
    return this.prisma.species.create({
      data: createSpeciesDto,
    });
  }

  findAll() {
    return this.prisma.species.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const species = await this.prisma.species.findUnique({
      where: { id },
      include: {
        sightings: true,
      },
    });

    if (!species) {
      throw new NotFoundException(`Especie con id ${id} no existe`);
    }

    return species;
  }
}
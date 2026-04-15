import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSightingDto } from './dto/create-sighting.dto';

@Injectable()
export class SightingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createSightingDto: CreateSightingDto) {
    // Validamos primero la FK para devolver un error claro al cliente.
    const species = await this.prisma.species.findUnique({
      where: { id: createSightingDto.speciesId },
      select: { id: true },
    });

    if (!species) {
      throw new NotFoundException(
        `La especie con id ${createSightingDto.speciesId} no existe`,
      );
    }

    return this.prisma.sighting.create({
      data: {
        quantity: createSightingDto.quantity,
        latitude: createSightingDto.latitude,
        longitude: createSightingDto.longitude,
        observedAt: createSightingDto.observedAt
          ? new Date(createSightingDto.observedAt)
          : undefined,
        status: createSightingDto.status,
        notes: createSightingDto.notes,
        photoPath: createSightingDto.photoPath,
        speciesId: createSightingDto.speciesId,
      },
      include: {
        species: true,
      },
    });
  }

  findAll(speciesId?: number) {
    // Filtro opcional por especie: si no llega speciesId, regresa todos.
    return this.prisma.sighting.findMany({
      where: speciesId ? { speciesId } : undefined,
      include: {
        species: true,
      },
      orderBy: {
        observedAt: 'desc',
      },
    });
  }

  async findOne(id: number) {
    const sighting = await this.prisma.sighting.findUnique({
      where: { id },
      include: {
        species: true,
      },
    });

    if (!sighting) {
      throw new NotFoundException(`Avistamiento con id ${id} no existe`);
    }

    return sighting;
  }
}
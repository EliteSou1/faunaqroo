import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { CreateSightingDto } from './dto/create-sighting.dto';
import { SightingsService } from './sightings.service';

@Controller('sightings')
export class SightingsController {
  constructor(private readonly sightingsService: SightingsService) {}

  @Post()
  create(@Body() createSightingDto: CreateSightingDto) {
    return this.sightingsService.create(createSightingDto);
  }

  @Get()
  findAll(@Query('speciesId') speciesId?: string) {
    if (speciesId === undefined) {
      return this.sightingsService.findAll();
    }

    const parsedSpeciesId = Number(speciesId);
    if (!Number.isInteger(parsedSpeciesId) || parsedSpeciesId <= 0) {
      throw new BadRequestException('speciesId debe ser un entero positivo');
    }

    return this.sightingsService.findAll(parsedSpeciesId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.sightingsService.findOne(id);
  }
}
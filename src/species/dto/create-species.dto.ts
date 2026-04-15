import { IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateSpeciesDto {
  @IsString()
  @MaxLength(120)
  commonName!: string;

  @IsOptional()
  @IsString()
  @MaxLength(180)
  scientificName?: string;

  @IsString()
  @MaxLength(100)
  group!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  imageUrl?: string;
}
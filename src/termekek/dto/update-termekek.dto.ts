import { PartialType } from '@nestjs/mapped-types';
import { CreateTermekekDto } from './create-termekek.dto';
import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Optional } from '@nestjs/common';

export class UpdateTermekekDto extends PartialType(CreateTermekekDto) {
  @IsOptional()
  @IsString()
  nev: string;

  @IsOptional()
  @IsNumber()
  ar: number;

  @Optional()
  @IsBoolean()
  elerheto: boolean;
}

import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateTermekekDto {
  @IsNotEmpty()
  @IsString()
  nev: string;

  @IsOptional()
  @IsNumber()
  ar: number;

  @IsNotEmpty()
  @IsBoolean()
  elerheto: boolean;
}

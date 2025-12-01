import { Injectable } from '@nestjs/common';
import { CreateTermekekDto } from './dto/create-termekek.dto';
import { UpdateTermekekDto } from './dto/update-termekek.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class TermekekService {
  constructor(private prisma: PrismaService) {}
  create(data: CreateTermekekDto) {
    return this.prisma.termekek.create({ data });
  }

  findAll() {
    return this.prisma.termekek.findMany();
  }

  findOne(id: number) {
    return this.prisma.termekek.findUnique({where: {id}});
  }

  update(id: number, updateTermekekDto: UpdateTermekekDto) {
    return this.prisma.termekek.update({where: {id}, data: updateTermekekDto});
  }

  remove(id: number) {
    return this.prisma.termekek.delete({where: {id}});
  }
}

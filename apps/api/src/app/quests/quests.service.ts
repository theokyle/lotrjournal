import { Injectable } from '@nestjs/common';
// import { CreateQuestDto } from './dto/create-quest.dto';
// import { UpdateQuestDto } from './dto/update-quest.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Quest } from '@shared/prisma-generated/types';
import { Prisma } from '@shared/prisma-generated/client';

@Injectable()
export class QuestsService {
  constructor(private prisma: PrismaService) {}

  create(data: Prisma.QuestCreateInput): Promise<Quest> {
    return this.prisma.quest.create({ data });
  }

  findAll(params: {
    skip?: number;
    take?: number;
    cursor?: Prisma.QuestWhereUniqueInput;
    where?: Prisma.QuestWhereInput;
    orderBy?: Prisma.QuestOrderByWithRelationInput;
  }): Promise<Quest[]> {
    const { skip, take, cursor, where, orderBy } = params;
    return this.prisma.quest.findMany({
      skip,
      take,
      cursor,
      where,
      orderBy,
    });
  }

  findOne(where: Prisma.QuestWhereUniqueInput) {
    return this.prisma.quest.findUnique({ where });
  }

  update(params: {
    where: Prisma.QuestWhereUniqueInput;
    data: Prisma.QuestUpdateInput;
  }) {
    return this.prisma.quest.update(params);
  }

  remove(where: Prisma.QuestWhereUniqueInput) {
    return this.prisma.quest.delete({ where });
  }
}

import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { QuestsService } from './quests.service';
import { CreateQuestDto } from './dto/create-quest.dto';
import { UpdateQuestDto } from './dto/update-quest.dto';

@Controller('quests')
export class QuestsController {
  constructor(private readonly questsService: QuestsService) {}

  @Post()
  create(@Body() createQuestDto: CreateQuestDto) {
    return this.questsService.create({
      name: createQuestDto.name,
      cycle: {connect: {id: createQuestDto.cycleId}},
      sequence: createQuestDto.sequence,});
  }

  @Get()
  findAll() {
    return this.questsService.findAll({});
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.questsService.findOne({id: id});
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateQuestDto: UpdateQuestDto) {
    return this.questsService.update({where:{id: id}, data:updateQuestDto});
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.questsService.remove({id: id});
  }
}

import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Post,
  Query,
} from "@nestjs/common";
import { CommunitiesService } from "./communities.service";
import { CreateCommunityDto } from "./dto/create-community.dto";
import { Community } from "./community.type";

@Controller("communities")
export class CommunitiesController {
  // Explicit injection also works with lightweight TypeScript runtimes such as tsx,
  // which do not emit TypeScript's design:paramtypes metadata.
  constructor(
    @Inject(CommunitiesService)
    private readonly communitiesService: CommunitiesService,
  ) {}

  @Get()
  findAll(@Query("search") search?: string): Community[] {
    return this.communitiesService.findAll(search);
  }

  @Get(":id")
  findOne(@Param("id") id: string): Community {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(@Body() createCommunityDto: CreateCommunityDto): Community {
    return this.communitiesService.create(createCommunityDto);
  }
}

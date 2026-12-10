import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { randomUUID } from "node:crypto";
import { Community, CreateCommunityInput } from "./community.type";

@Injectable()
export class CommunitiesService {
  // Week 1 intentionally uses memory-only storage. MongoDB can replace this
  // array later without changing the controller's HTTP contract.
  private readonly communities: Community[] = [];

  findAll(search?: string): Community[] {
    const query = search?.trim().toLocaleLowerCase();

    if (!query) {
      return [...this.communities];
    }

    return this.communities.filter((community) =>
      community.name.toLocaleLowerCase().includes(query),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);

    if (!community) {
      throw new NotFoundException(`Community with id "${id}" was not found.`);
    }

    return community;
  }

  create(input: CreateCommunityInput): Community {
    if (
      !input ||
      typeof input.name !== "string" ||
      typeof input.description !== "string" ||
      typeof input.type !== "string" ||
      input.name.trim().length === 0 ||
      input.description.trim().length === 0 ||
      input.type.trim().length === 0
    ) {
      throw new BadRequestException(
        "name, description, and type must be non-empty strings.",
      );
    }

    const community: Community = {
      id: randomUUID(),
      name: input.name.trim(),
      description: input.description.trim(),
      type: input.type.trim(),
      createdAt: new Date().toISOString(),
    };

    this.communities.push(community);
    return community;
  }
}

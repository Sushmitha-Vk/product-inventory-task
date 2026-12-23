import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

/**
 * The repository is already injected for you. Put ALL business logic in here
 * (not in the controller). Throw NotFoundException for a missing id -> Nest 404s.
 */
@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly repo: Repository<Product>,
  ) {}

  // TODO: create(dto) -> save; a duplicate SKU must surface as 409 ConflictException
  // TODO: findAll(filters) -> support ?category= ?search= ?inStock=true
  // TODO: findOne(id) -> return one or throw NotFoundException
  // TODO: update(id, dto) -> partial update; guard SKU uniqueness (409)
  // TODO: remove(id) -> delete or throw NotFoundException
  // TODO: adjustStock(id, delta) -> change quantity atomically; if the result
  //        would go below 0, throw BadRequestException and leave stock unchanged.
  // TODO: lowStock(threshold = 5) -> products at/below the threshold.

  // Sample so the app boots and you can confirm the repo is wired:
  async ping(): Promise<{ ok: true; count: number }> {
    const count = await this.repo.count();
    return { ok: true, count };
  }
}

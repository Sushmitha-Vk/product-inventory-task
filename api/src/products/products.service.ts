import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThanOrEqual, MoreThanOrEqual, Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

/**
 * The repository is already injected for you. Put ALL business logic in here
 * (not in the controller). Throw NotFoundException for a missing id -> Nest 404s.
 */
@Injectable()
export class ProductsService {


  // TODO: create(dto) -> save; a duplicate SKU must surface as 409 ConflictException
  // TODO: findAll(filters) -> support ?category= ?search= ?inStock=true
  // TODO: findOne(id) -> return one or throw NotFoundException
  // TODO: update(id, dto) -> partial update; guard SKU uniqueness (409)
  // TODO: remove(id) -> delete or throw NotFoundException
  // TODO: adjustStock(id, delta) -> change quantity atomically; if the result
  //        would go below 0, throw BadRequestException and leave stock unchanged.
  // TODO: lowStock(threshold = 5) -> products at/below the threshold.

  // Sample so the app boots and you can confirm the repo is wired:


  // async ping(): Promise<{ ok: true; count: number }> {
  //   const count = await this.repo.count();
  //   return { ok: true, count };
  // }


  constructor(
    @InjectRepository(Product)
    private readonly repo: Repository<Product>,
  ) { }

  async create(dto: CreateProductDto) {
    const existingProduct = await this.repo.findOne({
      where: { sku: dto.sku }
    });

    if (existingProduct) {
      throw new ConflictException('SKU already exists');
    }

    const product = this.repo.create(dto);

    return await this.repo.save(product);
  }

  async findAll(category?: string, search?: string, inStock?: string) {
    const query = this.repo.createQueryBuilder('product');

    if (category) {
      query.andWhere('product.category = :category', { category });
    }

    if (search) {
      query.andWhere(
        '(product.name LIKE :search OR product.sku LIKE :search)',
        { search: `%${search}%` }
      );
    }

    if (inStock === 'true') {
      query.andWhere('product.quantity > 0');
    }

    return await query.getMany();
  }

  async findOne(id: string) {
    const product = await this.repo.findOne({
      where: { id }
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async update(id: string, dto: UpdateProductDto) {
    const product = await this.findOne(id);

    if (dto.sku) {
      const existingProduct = await this.repo.findOne({
        where: { sku: dto.sku }
      });

      if (existingProduct && existingProduct.id !== id) {
        throw new ConflictException('SKU already exists');
      }
    }

    Object.assign(product, dto);

    return await this.repo.save(product);
  }
  async remove(id: string) {
    const product = await this.findOne(id);

    return await this.repo.remove(product);
  }

  async adjustStock(id: string, delta: number) {
    if (!Number.isInteger(delta)) {
      throw new BadRequestException('Delta must be an integer');
    }

    const result = await this.repo.decrement(
      { id, quantity: MoreThanOrEqual(-delta) },
      'quantity',
      -delta
    );

    if (result.affected === 0) {
      await this.findOne(id);
      throw new BadRequestException('Stock cannot be negative');
    }

    return await this.findOne(id);
  }


  async lowStock(threshold: number = 5) {
    return await this.repo.find({
      where: {
        quantity: LessThanOrEqual(threshold)
      }
    });
  }




}

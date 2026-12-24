import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags, ApiBody } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

/**
 * TODO (you implement): the REST endpoints from the brief.
 *   POST   /products                    create (409 on duplicate SKU)
 *   GET    /products                    list with ?category= ?search= ?inStock=
 *   GET    /products/low-stock          ?threshold=5   <-- declare BEFORE :id
 *   GET    /products/:id                one (404 if missing)
 *   PATCH  /products/:id                partial update
 *   DELETE /products/:id                delete (404 if missing)
 *   POST   /products/:id/adjust-stock   body { delta: number }
 *
 * Keep logic in the service. Declare fixed paths (summary / low-stock / stats)
 * BEFORE the /:id route so they are not captured by it.
 */
@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }

  // Sample route so the server boots and Swagger shows something. Replace as you build.
  // @Get('ping')
  // ping() {
  //   return this.productsService.ping();
  // }

  @Post()
  @ApiOperation({ summary: 'Create a new product' })
  @ApiResponse({ status: 201, description: 'Product created successfully' })
  @ApiResponse({ status: 409, description: 'SKU already exists' })
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }
  @Get()
  @ApiOperation({ summary: 'Get all products with filters' })
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'inStock', required: false })
  findAll(
    @Query('category') category?: string,
    @Query('search') search?: string,
    @Query('inStock') inStock?: string,
  ) {
    return this.productsService.findAll(category, search, inStock);
  }


  @Get('low-stock')
  lowStock(@Query('threshold') threshold: string = '5') {
    return this.productsService.lowStock(Number(threshold));
  }


  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateProductDto,
  ) {
    return this.productsService.update(id, dto);
  }
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
  @Post(':id/adjust-stock')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        delta: { type: 'integer', example: 5 },
      },
      required: ['delta'],
    },
  })
  adjustStock(
    @Param('id') id: string,
    @Body('delta') delta: number,
  ) {
    return this.productsService.adjustStock(id, delta);
  }








}

import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * TODO (you implement): model the Product.
 * Required fields from the brief:
 *   name      string   required, 2..120 chars
 *   sku       string   required, UNIQUE, pattern /^[A-Z0-9-]{4,20}$/
 *   category  string   required
 *   price     number   required, >= 0
 *   quantity  number   required, integer, >= 0
 * Hint: a unique SKU can be enforced at the DB level with { unique: true }.
 *
 * The id + timestamps below are done for you. Add the columns above.
 */
@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // TODO: add your columns here, e.g.
  // @Column()
  // name: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

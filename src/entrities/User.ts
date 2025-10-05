
import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Photo } from './Photo';

@Entity()
export class User {
  @PrimaryGeneratedColumn({type: 'int'})
  id: number;

  @Column({type: 'varchar',length: 255})
  firstName: string;

  @Column({type: 'varchar',length: 255})
  lastName: string;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @OneToMany(() => Photo, photo => photo.userId)
  photos: Photo[];
}

// 表之间的关联关系 一对一 一对多 多对一 多对多
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity()
export class Photo {
    @PrimaryGeneratedColumn({type: 'int'})
    id:number;

    @Column({type: 'varchar',length: 255})
    url:string;

    // 多对一关系 多个照片属于一个用户 photo的userId关联到User的id 
    // ()=> User 表示Photo表的userId关联到User表的id 这一步其实已经默认绑定PrimaryGeneratedColumn了
    // (user) => user.id 表示Photo表的userId关联到User表的id
    @ManyToOne(() => User, (user) => user)
    userId:number;
}
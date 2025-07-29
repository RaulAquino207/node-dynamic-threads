import { Column, Table, Model, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'admin_settings',
})
export class AdminSetting extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  group: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  token: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  config: string;
}

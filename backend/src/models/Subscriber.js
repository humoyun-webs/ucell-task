import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

export const Subscriber = sequelize.define('Subscriber', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  region: { type: DataTypes.STRING, allowNull: false },
  subscribers: { type: DataTypes.INTEGER, allowNull: false },
}, {
  tableName: 'subscribers',
  timestamps: false,
});

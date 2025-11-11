const { Model } = require('sequelize');
/**
 * @typedef {import('sequelize').Sequelize} Sequelize
 * @typedef {import('sequelize/types')} DataTypes
 */
/**
 * @param {DataTypes} DataTypes
 * @param {Sequelize} sequelize
 */
module.exports = (sequelize, DataTypes) => {
    class preference extends Model {
        static associate(models) {
            preference.belongsTo(models.User, {
                as: 'userDetails',
                foreignKey: 'user',
            });
        }
    }
    preference.init(
        {
            id: {
                type: DataTypes.UUID,
                primaryKey: true,
                defaultValue: DataTypes.UUIDV4,
                allowNull: false,
                autoIncrement: false,
            },
            user: {
                type: DataTypes.UUID,
                allowNull: false,
            },
            languages: {
                type: DataTypes.JSON, // array of strings
                allowNull: false,
            },
            level: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            experience: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            companyName: {
                type: DataTypes.STRING,
                allowNull: true,
            },
        },
        {
            sequelize,
            modelName: 'preference',
            tableName: 'Preferences',
            paranoid: true,
        }
    );
    return preference;
};



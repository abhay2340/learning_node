module.exports = {
    up: (queryInterface, Sequelize) => {
        return Promise.all([
            queryInterface.addColumn('Users', 'image', {
                type: Sequelize.STRING,
                allowNull: true,
            }),
            queryInterface.addColumn('Users', 'phoneNumber', {
                type: Sequelize.STRING,
                allowNull: true,
            }),
            queryInterface.addColumn('Users', 'address', {
                type: Sequelize.STRING,
                allowNull: true,
            }),
        ]);
    },
    down: (queryInterface) => {
        return Promise.all([
            queryInterface.removeColumn('Users', 'image'),
            queryInterface.removeColumn('Users', 'phoneNumber'),
            queryInterface.removeColumn('Users', 'address'),
        ]);
    },
};



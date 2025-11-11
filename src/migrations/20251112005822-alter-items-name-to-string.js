module.exports = {
    up: async (queryInterface, Sequelize) => {
        // Change name column from JSON to STRING
        await queryInterface.changeColumn('Items', 'name', {
            type: Sequelize.STRING,
            allowNull: false,
        });
    },

    down: async (queryInterface, Sequelize) => {
        // Revert back to JSON if needed
        await queryInterface.changeColumn('Items', 'name', {
            type: Sequelize.JSON,
            allowNull: false,
        });
    },
};


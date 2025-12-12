import { Op } from "sequelize"

export const handlePagination = async (model, query, attributes, extraWhere = {}) => {
    let { page = 1, limit = 10 } = query;

    page = parseInt(page)
    if (page < 1) page = 1
    limit = parseInt(limit)

    const offset = (page - 1) * limit;

    const filters = { ...handleFilteration(query.filter), ...extraWhere }
    const result = await model.findAndCountAll({
        where: filters,
        limit, offset, attributes,
        order: [['createdAt', 'DESC']]
    })

    return {
        totalItems: result.count,
        totalPages: Math.ceil(result.count / limit),
        currentPage: page,
        data: result.rows
    }
}

/**
 * Apply filter definitions to a MongoDB aggregation pipeline.
 * @param {Array} filters - Array of filter objects from the client
*/

function handleFilteration(filters) {
    if (!filters?.length || filters?.length === 0) return {};

    const f = {}
    filters?.forEach((item) => {
        switch (item.type) {
            case 'search':
                f[item.field] = { [Op.iRegexp]: item.value }
                break;

            case 'number':
                { }
                break;

            case 'boolean':
                { }
                break;

            case 'groupValueFilter':
                { }
                break;

            case 'date':
                { }
                break;

            case 'minmax':
                { }
                break;
        }
    })

    return f
}
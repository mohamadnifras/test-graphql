
const {QueryResolvers} = require('./queries');
const {MutationResolver} = require('./mutations');


const resolvers = {
    Query: Object.assign({}, QueryResolvers.Query),
    Mutation: Object.assign({}, MutationResolver.Mutation),
};

module.exports = {resolvers};
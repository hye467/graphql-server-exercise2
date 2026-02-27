export const postResolvers = {
  Query: {
    posts: (_, __, { dataSources }) => {
      return dataSources.PostAPI.getPosts();
    },
    post: (_, { id }, { dataSources }) => {
      return dataSources.PostAPI.getPostById(id);
    },
  },
  Post: {
    comments: (parent, _, { dataSources }) => {
      console.log(parent);
      return dataSources.CommentAPI.getComments().then((comments) =>
        comments.filter((c) => c.postId === parent.id)
      );
    },
  },
};

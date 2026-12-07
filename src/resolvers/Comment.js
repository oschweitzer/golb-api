const author = async (parent, args, context) =>
  await context.prisma.comment
    .findUnique({ where: { id: parent.id } })
    .author();

const article = async (parent, args, context) =>
  await context.prisma.comment
    .findUnique({ where: { id: parent.id } })
    .article();

const Comment = {
  author,
  article,
};

export default Comment;

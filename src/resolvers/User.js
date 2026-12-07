const articles = async (parent, args, context) =>
  await context.prisma.user.findUnique({ where: { id: parent.id } }).articles();

const comments = async (parent, args, context) =>
  await context.prisma.user.findUnique({ where: { id: parent.id } }).comments();

const User = {
  articles,
  comments,
};

export default User;

export default () => ({
  port: parseInt(process.env.PORT ?? '5000', 10),
  database: {
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: '369258qw',
    database: 'postgres',
  },
});

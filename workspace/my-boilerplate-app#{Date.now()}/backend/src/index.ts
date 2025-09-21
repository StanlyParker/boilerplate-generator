import 'dotenv/config';
import app from './app';
const PORT = Number(process.env.PORT ?? 4000);
if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => { console.log('Backend running on port', PORT); });
}
export default app;
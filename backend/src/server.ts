import fastify from 'fastify';
import {prisma} from './lib/prisma';
import "dotenv/config";
import { createTrip } from './routes/trip/create-trip';
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';
import { getTrips } from './routes/trip/get-all-trips';
import { getTrip } from './routes/trip/get-trip';
import cors from '@fastify/cors';

const app = fastify();

app.register(cors, { 
  origin: true
});

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(createTrip)
app.register(getTrips)
app.register(getTrip)

app.listen({ port: 3333 }).then(() => {
    console.log('🚀 Server running on http://localhost:3333')
})
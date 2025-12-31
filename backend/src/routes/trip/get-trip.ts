import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { prisma } from "../../lib/prisma";
import { z } from "zod";


export async function getTrip(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().get("/trip/:id", {
        schema: {
            params: z.object({
                id: z.string().uuid(),
            })
        },
    }, async(request, response) => {
        const tripId = request.params.id

        const trip = await prisma.trip.findUnique({
            where: {
                id: tripId
            }
        })

        if(!trip){
            return response.status(404).send({ message: "Trip not found." })
        }

        return {trip}
    })
}
import { medusaIntegrationTestRunner } from "@medusajs/test-utils";
import { Readable } from "stream";
import { messageStore } from "../../src/api/stream/route";
jest.setTimeout(10 * 60 * 10000); // 10 minutes

const STREAM_COUNT = 30;

medusaIntegrationTestRunner({
  inApp: true,
  testSuite: ({ api }) => {
    describe("Stream", () => {
      it("stream the endpoint", async () => {
        const identifier = `test_${Math.random()
          .toString(36)
          .substring(2, 15)}`;

        const waitForStream = (stream: Readable): Promise<void> => {
          return new Promise<void>((resolve, reject) => {
            stream.on("end", () => {
              resolve();
            });
            stream.on("error", (error) => {
              reject(error);
            });

            stream.resume();
          });
        };

        for (let i = 0; i < STREAM_COUNT; i++) {
          const response = await api.post(
            "/stream",
            {
              identifier,
              messages: [
                {
                  role: "user",
                  parts: [{ type: "text", text: `Hello do your thing${i}` }],
                },
              ],
            },
            {
              responseType: "stream",
            }
          );

          expect(response.status).toEqual(200);

          const stream = response.data as Readable;
          await waitForStream(stream);

          console.log(`Stream ${i + 1}/${STREAM_COUNT} ended`);

          if (i === STREAM_COUNT - 1) {
            const messages = messageStore.get(identifier) || [];
            console.log("All messages for identifier:", identifier);
            console.log(JSON.stringify(messages, null, 2));
          }
        }
      });
    });
  },
});

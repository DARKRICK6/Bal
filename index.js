export default {
  async fetch(request) {
    try {
      const url = new URL(request.url);
      const rc = url.searchParams.get("rc");

      if (!rc) {
        return new Response(
          JSON.stringify({
            success: false,
            message: "RC number is required",
            example: "?rc=KL43G1669",
          }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      // Original API
      const apiURL = `https://vehicle-eight-vert.vercel.app/api?rc=${rc}`;

      const response = await fetch(apiURL);
      const data = await response.json();

      // Custom Response
      const customResponse = {
        success: true,
        "API CREATED BY": "yashcodewithai",
        rc: rc,
        result: data
      };

      return new Response(JSON.stringify(customResponse, null, 2), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        },
      });

    } catch (error) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Something went wrong",
          message: error.message,
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  },
};

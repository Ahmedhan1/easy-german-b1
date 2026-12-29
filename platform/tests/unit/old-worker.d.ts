declare module "*/_worker.js" {
  const worker: {
    fetch(request: Request, env: object, ctx: ExecutionContext): Promise<Response>;
  };
  export default worker;
}

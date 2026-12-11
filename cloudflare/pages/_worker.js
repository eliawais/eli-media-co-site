export default {
  fetch(request, env) {
    return env.PORTFOLIO.fetch(request);
  },
};

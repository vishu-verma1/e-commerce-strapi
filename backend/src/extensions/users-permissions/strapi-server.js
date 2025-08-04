// src/extensions/users-permissions/strapi-server.js

module.exports = (plugin) => {
  const defaultRegister = plugin.controllers.auth.register;

  plugin.controllers.auth.register = async (ctx) => {
    const { phone, ...restBody } = ctx.request.body;

    // Temporarily replace ctx.request.body for the default register
    ctx.request.body = restBody;

    const response = await defaultRegister(ctx);

    // After user is created, update phone
    if (response?.user?.id && phone) {
      await strapi.entityService.update('plugin::users-permissions.user', response.user.id, {
        data: { phone },
      });

      response.user.phone = phone;
    }

    return response;
  };

  return plugin;
};

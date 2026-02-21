import _ from "underscore";

// Global event triggered from all around the app, consumed in the HeaderView
const headerEvent = _.extend({}, Backbone.Events);
export { headerEvent };

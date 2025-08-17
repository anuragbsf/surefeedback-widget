// src/server.js
import {
  Server,
  Model,
  Response,
  belongsTo,
  hasMany,
  Factory,
  RestSerializer
} from 'miragejs'
import faker from 'faker'

const BaseSerializer = RestSerializer.extend({
  root: false,
  embed: true,
  keyForAttribute (attr) {
    return attr
      .split(/(?=[A-Z])/)
      .join('_')
      .toLowerCase()
  }
})

export function makeServer ({ environment = 'development' } = {}) {
  const server = new Server({
    environment,

    models: {
      user: Model,
      websitePage: Model.extend({
        threads: hasMany('websiteThread')
      }),
      websiteThread: Model.extend({
        parent_id: belongsTo('websitePage'),
        author: belongsTo('user'),
        comments: hasMany('comment')
      }),
      comment: Model.extend({
        post: belongsTo('websiteThread')
      })
    },

    factories: {
      thread: Factory.extend({
        slug (i) {
          return `Comment ${i}`
        },
        screenPosition () {
          return [
            faker.random.number({ min: 0, max: 1, precision: 0.0001 }),
            faker.random.number({ min: 0, max: 1, precision: 0.0001 })
          ]
        },
        content (i) {
          return {
            rendered: `Comment ${i}`
          }
        },
        date () {
          return faker.date.past().toLocaleDateString()
        },
        date_gmt () {
          return faker.date.past().toLocaleDateString()
        }
      })
    },

    serializers: {
      application: BaseSerializer,
      websitePage: BaseSerializer.extend({
        embed: true,
        include: ['threads', 'comments']
      }),
      websiteThread: BaseSerializer.extend({
        embed: true,
        include: ['comments']
      })
    },

    seeds (server) {
      //   server.create("user", { name: "Bob" });
      //   server.create("user", { name: "Alice" });
    },

    routes () {
      this.urlPrefix = 'https://projecthuddle.local/wp-json/projecthuddle/v2'
      this.get('/website-page/:id', (schema, request) => {
        return schema.websitePage.find(id)
      })
    }
  })

  return server
}

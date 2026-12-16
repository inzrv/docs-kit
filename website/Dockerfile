FROM node:24-bookworm-slim

WORKDIR /home/node/website
RUN chown node:node .
USER node

COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --no-fund --no-audit

COPY --chown=node:node . .

ENV NO_UPDATE_NOTIFIER=1
CMD ["npm", "start", "--", "--host", "0.0.0.0", "--port", "3000", "--poll", "1000"]

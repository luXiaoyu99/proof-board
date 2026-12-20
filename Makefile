.PHONY: start test clean clean-apply

start:
	node app/server/server.mjs

test:
	node --test app/tests/*.test.mjs

# Dry run: lists caches and logs that can be removed. Nothing is deleted.
clean:
	node app/command/clean.mjs

clean-apply:
	node app/command/clean.mjs --apply

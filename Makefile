.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1289 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1289 demo

grafico:
	./bin/ara1289 grafico > assets/grafico.svg

serve:
	./bin/ara1289 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1289 grafico > "$${TMPDIR:-/tmp}/ara1289-grafico-check.svg"
	diff assets/grafico.svg "$${TMPDIR:-/tmp}/ara1289-grafico-check.svg"
	./bin/ara1289 demo > /dev/null
	./bin/ara1289 simulate exemplo/cenario.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__

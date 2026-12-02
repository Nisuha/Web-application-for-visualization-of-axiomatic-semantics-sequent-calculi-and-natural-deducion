# Express-JS with Z3-Solver

A small server that answers one question for the frontend: does an implication hold?
It listens on port 8000 and passes each implication to `theoremProver.py`, which asks the Z3 theorem prover.

## Usage
- Run ```pip install -r requirements.txt``` to install z3
- Run ```npm i``` to install all dependencies
- Run ```npm run dev``` to start the server with Nodemon, which reloads it after changes
- or run ```npm start``` to start it without reloading
- Open your browser on address ```localhost:8000```; it answers `Hello World`

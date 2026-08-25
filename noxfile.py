"""Nox sessions for building and previewing the docs.
"""

import nox


@nox.session(venv_backend="none")
def docs(session):
    """Build the docs as a static site."""
    session.chdir("docs")
    session.run("myst", "build", "--html", external=True)


@nox.session(name="docs:live", venv_backend="none")
def docs_live(session):
    """Run the docs live-reload dev server."""
    session.chdir("docs")
    session.run("myst", "start", external=True)

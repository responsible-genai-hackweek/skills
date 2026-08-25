"""Nox sessions for building and previewing the docs."""

import nox

nox.options.default_venv_backend = "uv"


@nox.session()
def docs(session):
    """Build the docs as a static site."""
    session.install("mystmd")
    session.chdir("docs")
    session.run("myst", "build", "--html")


@nox.session(name="docs:live")
def docs_live(session):
    """Run the docs live-reload dev server."""
    session.install("mystmd")
    session.chdir("docs")
    session.run("myst", "start")

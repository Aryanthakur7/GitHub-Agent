from git import Repo

def clone_repo(repo_url, run_id):

    clone_path = f"./temp/{run_id}"

    Repo.clone_from(repo_url, clone_path)

    return clone_path

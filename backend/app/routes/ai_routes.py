from fastapi import APIRouter, Depends
from app import schemas, models, auth, utils

router = APIRouter(prefix="/tasks", tags=["ai"])

@router.post("/improve", response_model=schemas.TaskImproveResponse)
def improve_task(
    request: schemas.TaskImproveRequest,
    current_user: models.User = Depends(auth.get_current_user)
):
    improved_text = utils.improve_text(request.text)
    return {"improved_text": improved_text}


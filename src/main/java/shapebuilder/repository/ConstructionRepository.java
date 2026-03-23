package shapebuilder.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import shapebuilder.Construction;

public interface ConstructionRepository extends JpaRepository<Construction, Long> {
}

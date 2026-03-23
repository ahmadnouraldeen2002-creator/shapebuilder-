package shapebuilder.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import shapebuilder.Form;

public interface FormRepository extends JpaRepository<Form, Long> {
}